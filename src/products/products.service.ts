import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto, userId: number): Promise<Product> {
    const product = this.productsRepository.create({
      ...createProductDto,
      userId,
    });

    return this.productsRepository.save(product);
  }

  async findAll(userId?: number): Promise<Product[]> {
    const query = this.productsRepository.createQueryBuilder('product')
      .leftJoinAndSelect('product.user', 'user')
      .select([
        'product',
        'user.id',
        'user.name',
        'user.email'
      ]);

    if (userId) {
      query.where('product.userId = :userId', { userId });
    }

    return query.getMany();
  }

  async findOne(id: number, userId?: number): Promise<Product> {
    const query = this.productsRepository.createQueryBuilder('product')
      .leftJoinAndSelect('product.user', 'user')
      .select([
        'product',
        'user.id',
        'user.name',
        'user.email'
      ])
      .where('product.id = :id', { id });

    if (userId) {
      query.andWhere('product.userId = :userId', { userId });
    }

    const product = await query.getOne();

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto, userId: number): Promise<Product> {
    const product = await this.findOne(id);

    if (product.userId !== userId) {
      throw new ForbiddenException('You can only update your own products');
    }

    await this.productsRepository.update(id, updateProductDto);
    return this.findOne(id);
  }

  async remove(id: number, userId: number): Promise<void> {
    const product = await this.findOne(id);

    if (product.userId !== userId) {
      throw new ForbiddenException('You can only delete your own products');
    }

    await this.productsRepository.remove(product);
  }

  async findByCategory(category: string): Promise<Product[]> {
    return this.productsRepository.find({
      where: { category, isActive: true },
      relations: ['user'],
    });
  }
}
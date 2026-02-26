import { Test, TestingModule } from '@nestjs/testing';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';

describe('CarsController', () => {
  let controller: CarsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarsController],
      providers: [
        {
          provide: CarsService,
          useValue: {
            findAllCars: () => [],
            getCarById: (id: number) => ({ id, name: 'mock', model: 2025 }),
            createCar: (c) => ({ id: 999, ...c }),
            updateCar: (id: number, update) => ({ id, name: update.name ?? 'mock', model: update.model ?? 2025 }),
            deleteCar: (id: number) => undefined,
          },
        },
      ],
    }).compile();

    controller = module.get<CarsController>(CarsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

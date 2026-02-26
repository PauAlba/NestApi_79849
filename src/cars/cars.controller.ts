import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { CarsService } from './cars.service';
import { UpperCasePipe } from '../pipes/upper-case/upper-case.pipe';
import type { Car, CreateCar, UpdateCar } from 'src/models/car.model';



@Controller('cars')
export class CarsController {
 
 constructor(private readonly carService:CarsService){}
 @Get()
 getAllCars(){
    return this.carService.findAllCars();
    }


  //
     @Get(':id')
    getCarsById( @Param('id',ParseIntPipe) id: number){
        const car = this.carService.getCarById(id);
        return car;

    }

    @Post()
    createCar(@Body() body : CreateCar){
        const result = this.carService.createCar(body);
        return result;
    }

        @Get(':id/:model')
        getModelByCarId (@Param('id',ParseIntPipe) id: number,
        @Param('model',UpperCasePipe) model :string)
  {
    return model;
    }

    @Put(':id')
    updateCar(@Param('id',ParseIntPipe) id: number, @Body() body : Partial<CreateCar>){
        const updated = this.carService.updateCar(id, body);
        return updated;
    }

    @Delete(':id')
    deleteCar(@Param('id',ParseIntPipe) id: number){
        this.carService.deleteCar(id);
        return { message: `Car with id: ${id} has been deleted` };
    }


}





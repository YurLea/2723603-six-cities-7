import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsString,
  Length,
  Max,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator';

import { CITY_NAMES, type CityName } from '../../../../types/city.type.js';
import {
  GOODS,
  HOUSING_TYPES,
  type Goods,
  type HousingType,
} from '../../../../types/offer.type.js';
import { LocationDto } from './create-offer.dto.js';

// Поле можно не передавать, но null не должен обходить проверку и попадать в БД.
const isProvided = (_dto: object, value: unknown): boolean => value !== undefined;

export class UpdateOfferDto {
  @ValidateIf(isProvided)
  @IsString()
  @Length(10, 100)
  public title?: string;

  @ValidateIf(isProvided)
  @IsString()
  @Length(20, 1024)
  public description?: string;

  @ValidateIf(isProvided)
  @IsIn(CITY_NAMES)
  public city?: CityName;

  @ValidateIf(isProvided)
  @IsString()
  @IsNotEmpty()
  public previewImage?: string;

  @ValidateIf(isProvided)
  @IsArray()
  @ArrayMinSize(6)
  @ArrayMaxSize(6)
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  public images?: string[];

  @ValidateIf(isProvided)
  @IsBoolean()
  public isPremium?: boolean;

  @ValidateIf(isProvided)
  @IsBoolean()
  public isFavorite?: boolean;

  @ValidateIf(isProvided)
  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(1)
  @Max(5)
  public rating?: number;

  @ValidateIf(isProvided)
  @IsIn(HOUSING_TYPES)
  public type?: HousingType;

  @ValidateIf(isProvided)
  @IsInt()
  @Min(1)
  @Max(8)
  public bedrooms?: number;

  @ValidateIf(isProvided)
  @IsInt()
  @Min(1)
  @Max(10)
  public maxAdults?: number;

  @ValidateIf(isProvided)
  @IsInt()
  @Min(100)
  @Max(100000)
  public price?: number;

  @ValidateIf(isProvided)
  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique()
  @IsIn(GOODS, { each: true })
  public goods?: Goods[];

  @ValidateIf(isProvided)
  @IsObject()
  @ValidateNested()
  @Type(() => LocationDto)
  public location?: LocationDto;
}

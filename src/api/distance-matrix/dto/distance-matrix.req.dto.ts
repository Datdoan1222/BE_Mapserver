import {
  StringField,
  StringFieldOptional,
} from '../../../decorators/field.decorators';

export class DistanceMatrixReqDto {
  @StringField()
  origin: string;

  @StringField()
  destinations: string;

  @StringFieldOptional()
  vehicle: string = 'driving';
}

import { StringFieldOptional } from '../../../decorators/field.decorators';

export class GeocodeReqDto {
  @StringFieldOptional()
  address?: string;

  @StringFieldOptional()
  latlng?: string;
}

import { Module } from '@nestjs/common';
import { NovaFeatureController } from './nova-feature.controller';

@Module({
  controllers: [NovaFeatureController],
})
export class NovaFeatureModule {}

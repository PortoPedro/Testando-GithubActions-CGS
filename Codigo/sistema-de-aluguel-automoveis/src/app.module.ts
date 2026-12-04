import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AutomovelModule } from './automovel/automovel.module';
import { ContratanteModule } from './contratante/contratante.module';
import { AuthModule } from './auth/auth.module';
import { AluguelModule } from './aluguel/aluguel.module';
import { PrismaModule } from './prisma/prisma.module';
import { HealthModule } from './health/health.module';
import { NovaFeatureModule } from './nova-feature/nova-feature.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ContratanteModule,
    AutomovelModule,
    AuthModule,
    AluguelModule,
    PrismaModule,
    HealthModule,
    NovaFeatureModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

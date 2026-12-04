import { Controller, Get } from '@nestjs/common';

@Controller('novafeature')
export class NovaFeatureController {
  @Get()
  getNovaFeature() {
    return {
      mensagem: 'Nova feature no ar! Implantada pelo pipeline de CI/CD.',
      timestamp: new Date().toISOString(),
    };
  }
}

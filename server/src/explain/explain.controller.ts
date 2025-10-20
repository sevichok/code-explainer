import { Controller, Post, Body } from '@nestjs/common';
import { ExplainService } from './explain.service';
import { CreateExplainDto } from './dto/create-explain.dto';

@Controller('api/explain')
export class ExplainController {
  constructor(private readonly explainService: ExplainService) {}

  @Post()
  async explain(@Body() dto: CreateExplainDto) {
    const explanation = await this.explainService.explainCode(
      dto.code,
      dto.language,
    );
    return { explanation };
  }
}

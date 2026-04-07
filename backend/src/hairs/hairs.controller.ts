import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { HairsService } from './hairs.service';
import { CreateHairDto, CreateHairUploadDto, UpdateHairDto } from './dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import {
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Hairs')
@Controller('hairs')
export class HairsController {
  constructor(private readonly hairsService: HairsService) {}

  @ApiOperation({ summary: 'Create a new hair' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({
    status: 201,
    description: 'The hair has been successfully created.',
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiBody({ type: CreateHairUploadDto })
  @Post()
  @UseInterceptors(FilesInterceptor('files', 6))
  async createHair(
    @Body() createHairDto: CreateHairDto,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.hairsService.createHair(createHairDto, files);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get hair by id' })
  @ApiResponse({ status: 200, description: 'Hair' })
  @ApiResponse({ status: 404, description: 'Hair not found' })
  async getHairById(@Param('id') id: string) {
    return this.hairsService.getHairById(id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all hairs' })
  @ApiResponse({ status: 200, description: 'Hairs list' })
  @ApiQuery({ name: 'query', type: String, required: false })
  async getAllHairs(@Query('query') query?: string) {
    return this.hairsService.getAllHairs(query);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update hair' })
  @ApiResponse({ status: 200, description: 'Hair updated' })
  @ApiResponse({ status: 404, description: 'Hair not found' })
  @ApiBody({ type: UpdateHairDto })
  async updateHair(
    @Param('id') id: string,
    @Body() updateHairDto: UpdateHairDto,
  ) {
    return this.hairsService.updateHair(id, updateHairDto);
  }
}

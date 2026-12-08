import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '../../common/decorators/roles.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RoleGuard } from '../../common/guards/role_guards.js';
import { Roles } from '../../generated/prisma/enums.js';
import { BranchesService } from './branches.service.js';
import { CreateBranchDto } from './dto/create.branches.js';

@ApiTags('Branches')
@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Controller('branches')
export class BranchesController {
  constructor(private readonly branchesService: BranchesService) {}

  @ApiOperation({ summary: 'creator, admin' })
  @Role(Roles.creator, Roles.admin)
  @Get()
  getAllBranches(@Req() req: any) {
    return this.branchesService.getAllBranches(req.user);
  }

  @ApiOperation({ summary: 'creator' })
  @Role(Roles.creator)
  @Post()
  createBranch(
    @Req() req: { user: { center_id: number } },
    @Body() payload: CreateBranchDto,
  ) {
    return this.branchesService.createBranch(req.user.center_id, payload);
  }
}

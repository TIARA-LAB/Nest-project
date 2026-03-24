import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get(':id/bookmarks')
  async getBookmarks(@Param('id') id: string) {
    return this.userService.getUserBookmarks(+id);
  }
}

import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Headers,
  UnauthorizedException,
} from '@nestjs/common';
import { BookmarkService } from './bookmark.service';
import * as jwt from 'jsonwebtoken';

@Controller('bookmarks')
export class BookmarkController {
  constructor(private bookmarkService: BookmarkService) {}

  private verifyToken(authorization: string) {
    if (!authorization || !authorization.startsWith('Bearer ')) {
      throw new UnauthorizedException('No token provided');
    }

    const token = authorization.slice(7); // Remove "Bearer "
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;
      return payload;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }

  @Get()
  async getBookmarks(@Headers('authorization') authorization: string) {
    const user = this.verifyToken(authorization);
    return this.bookmarkService.getUserBookmarks(user.userId);
  }

  @Post()
  async createBookmark(
    @Body() body: { title: string; link: string },
    @Headers('authorization') authorization: string,
  ) {
    const user = this.verifyToken(authorization);
    return this.bookmarkService.createBookmark(user.userId, body.title, body.link);
  }

  @Put(':id')
  async updateBookmark(
    @Param('id') id: string,
    @Body() body: { title?: string; link?: string },
    @Headers('authorization') authorization: string,
  ) {
    const user = this.verifyToken(authorization);
    return this.bookmarkService.updateBookmark(+id, user.userId, body);
  }

  @Delete(':id')
  async deleteBookmark(
    @Param('id') id: string,
    @Headers('authorization') authorization: string,
  ) {
    const user = this.verifyToken(authorization);
    return this.bookmarkService.deleteBookmark(+id, user.userId);
  }
}

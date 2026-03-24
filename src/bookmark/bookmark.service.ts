import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookmarkService {
  constructor(private prisma: PrismaService) {}

  async getUserBookmarks(userId: number) {
    return this.prisma.bookmark.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createBookmark(userId: number, title: string, link: string) {
    return this.prisma.bookmark.create({
      data: { title, link, userId },
      select: { id: true, title: true, link: true, createdAt: true },
    });
  }

  async updateBookmark(id: number, userId: number, data: { title?: string; link?: string }) {
    const bookmark = await this.prisma.bookmark.findFirst({
      where: { id, userId },
    });

    if (!bookmark) {
      throw new NotFoundException('Bookmark not found');
    }

    return this.prisma.bookmark.update({
      where: { id },
      data,
    });
  }

  async deleteBookmark(id: number, userId: number) {
    const bookmark = await this.prisma.bookmark.findFirst({
      where: { id, userId },
    });

    if (!bookmark) {
      throw new NotFoundException('Bookmark not found');
    }

    return this.prisma.bookmark.delete({ where: { id } });
  }
}

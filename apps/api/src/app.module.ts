import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppwriteModule } from './appwrite/appwrite.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { EditorModule } from './editor/editor.module';

@Module({
  imports: [AppwriteModule, ConfigModule.forRoot(), PrismaModule, EditorModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

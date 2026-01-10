import { MigrationInterface, QueryRunner } from 'typeorm'

export class SeedPosts1768063948567 implements MigrationInterface {
  public async up (queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
        `INSERT INTO posts (post_id, author, content) VALUES 
        ('b0f3d72a-b8a9-45ec-a8f0-a14f65f3597d', 'some@email.dio', 'Some tuit about that'),
        ('11f8ad35-c86c-49dc-9c8b-ef31cb1e758f', 'user@dio.me', 'User about DIO')`
    )
  }

  public async down (queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
        `DELETE FROM posts WHERE post_id IN 
        ('b0f3d72a-b8a9-45ec-a8f0-a14f65f3597d', '11f8ad35-c86c-49dc-9c8b-ef31cb1e758f')`
    )
  }
}
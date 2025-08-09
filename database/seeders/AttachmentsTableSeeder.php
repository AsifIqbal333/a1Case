<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class AttachmentsTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {


        \DB::table('attachments')->delete();

        \DB::table('attachments')->insert(array(
            0 =>
                array(
                    'id' => 1,
                    'attachmentable_type' => 'App\\Models\\Brand',
                    'attachmentable_id' => 1,
                    'filename' => 'apple-logo.png',
                    'original_name' => 'apple-logo.png',
                    'file_path' => '/assets/apple-logo.png',
                    'file_type' => 'image',
                    'mime_type' => 'image/png',
                    'file_size' => 1024,
                    'created_at' => '2025-06-26 13:41:18',
                    'updated_at' => '2025-06-26 13:41:18',
                ),
            1 =>
                array(
                    'id' => 11,
                    'attachmentable_type' => 'App\\Models\\Design',
                    'attachmentable_id' => 1,
                    'filename' => 'flag-usa.png',
                    'original_name' => 'flag-usa.png',
                    'file_path' => '/assets/flag-usa.png',
                    'file_type' => 'image',
                    'mime_type' => 'image/png',
                    'file_size' => 419287,
                    'created_at' => '2025-06-17 18:33:28',
                    'updated_at' => '2025-06-17 18:33:28',
                ),
            2 =>
                array(
                    'id' => 12,
                    'attachmentable_type' => 'App\\Models\\Design',
                    'attachmentable_id' => 1,
                    'filename' => 'apple-case.jpeg',
                    'original_name' => 'apple-case.jpeg',
                    'file_path' => '/assets/apple-case.jpeg',
                    'file_type' => 'image',
                    'mime_type' => 'image/png',
                    'file_size' => 146720,
                    'created_at' => '2025-06-17 18:33:28',
                    'updated_at' => '2025-06-17 18:33:28',
                ),
            3 =>
                array(
                    'id' => 13,
                    'attachmentable_type' => 'App\\Models\\Design',
                    'attachmentable_id' => 3,
                    'filename' => 'flag-usa.png',
                    'original_name' => 'flag-usa.png',
                    'file_path' => '/assets/flag-usa.png',
                    'file_type' => 'image',
                    'mime_type' => 'image/jpeg',
                    'file_size' => 48147,
                    'created_at' => '2025-06-17 18:33:36',
                    'updated_at' => '2025-06-17 18:33:36',
                ),
            4 =>
                array(
                    'id' => 14,
                    'attachmentable_type' => 'App\\Models\\Design',
                    'attachmentable_id' => 3,
                    'filename' => 'apple-case.jpeg',
                    'original_name' => 'apple-case.jpeg',
                    'file_path' => '/assets/apple-case.jpeg',
                    'file_type' => 'image',
                    'mime_type' => 'image/jpeg',
                    'file_size' => 35799,
                    'created_at' => '2025-06-17 18:33:36',
                    'updated_at' => '2025-06-17 18:33:36',
                ),
            5 =>
                array(
                    'id' => 15,
                    'attachmentable_type' => 'App\\Models\\Design',
                    'attachmentable_id' => 4,
                    'filename' => 'flag-usa.png',
                    'original_name' => 'flag-usa.png',
                    'file_path' => '/assets/flag-usa.png',
                    'file_type' => 'image',
                    'mime_type' => 'image/jpeg',
                    'file_size' => 25748,
                    'created_at' => '2025-06-17 18:33:48',
                    'updated_at' => '2025-06-17 18:33:48',
                ),
            6 =>
                array(
                    'id' => 16,
                    'attachmentable_type' => 'App\\Models\\Design',
                    'attachmentable_id' => 4,
                    'filename' => 'apple-case.jpeg',
                    'original_name' => 'apple-case.jpeg',
                    'file_path' => '/assets/apple-case.jpeg',
                    'file_type' => 'image',
                    'mime_type' => 'image/png',
                    'file_size' => 376002,
                    'created_at' => '2025-06-17 18:33:48',
                    'updated_at' => '2025-06-17 18:33:48',
                ),
            7 =>
                array(
                    'id' => 17,
                    'attachmentable_type' => 'App\\Models\\Design',
                    'attachmentable_id' => 5,
                    'filename' => 'flag-usa.png',
                    'original_name' => 'flag-usa.png',
                    'file_path' => '/assets/flag-usa.png',
                    'file_type' => 'image',
                    'mime_type' => 'image/jpeg',
                    'file_size' => 443048,
                    'created_at' => '2025-06-17 18:34:05',
                    'updated_at' => '2025-06-17 18:34:05',
                ),
            8 =>
                array(
                    'id' => 18,
                    'attachmentable_type' => 'App\\Models\\Design',
                    'attachmentable_id' => 5,
                    'filename' => 'apple-case.jpeg',
                    'original_name' => 'apple-case.jpeg',
                    'file_path' => '/assets/apple-case.jpeg',
                    'file_type' => 'image',
                    'mime_type' => 'image/png',
                    'file_size' => 146720,
                    'created_at' => '2025-06-17 18:34:06',
                    'updated_at' => '2025-06-17 18:34:06',
                ),
            9 =>
                array(
                    'id' => 19,
                    'attachmentable_type' => 'App\\Models\\Design',
                    'attachmentable_id' => 2,
                    'filename' => 'flag-usa.png',
                    'original_name' => 'flag-usa.png',
                    'file_path' => '/assets/flag-usa.png',
                    'file_type' => 'image',
                    'mime_type' => 'image/png',
                    'file_size' => 453136,
                    'created_at' => '2025-06-17 18:34:22',
                    'updated_at' => '2025-06-17 18:34:22',
                ),
            10 =>
                array(
                    'id' => 20,
                    'attachmentable_type' => 'App\\Models\\Design',
                    'attachmentable_id' => 2,
                    'filename' => 'apple-case.jpeg',
                    'original_name' => 'apple-case.jpeg',
                    'file_path' => '/assets/apple-case.jpeg',
                    'file_type' => 'image',
                    'mime_type' => 'image/png',
                    'file_size' => 103572,
                    'created_at' => '2025-06-17 18:34:22',
                    'updated_at' => '2025-06-17 18:34:22',
                ),
            // 11 =>
            //     array(
            //         'id' => 21,
            //         'attachmentable_type' => 'App\\Models\\Setting',
            //         'attachmentable_id' => 1,
            //         'filename' => '61fc545b-33f6-480e-8510-4294f9537914.mp4',
            //         'original_name' => 'bandicam 2025-06-24 16-17-08-185.mp4',
            //         'file_path' => '/storage/technology-videos/61fc545b-33f6-480e-8510-4294f9537914.mp4',
            //         'file_type' => 'video',
            //         'mime_type' => 'video/mp4',
            //         'file_size' => 528859,
            //         'created_at' => '2025-06-26 14:03:14',
            //         'updated_at' => '2025-06-26 14:03:14',
            //     ),
            // 12 =>
            //     array(
            //         'id' => 22,
            //         'attachmentable_type' => 'App\\Models\\Setting',
            //         'attachmentable_id' => 1,
            //         'filename' => 'e554dc34-fb83-4597-8505-4b89ac6dab1d.mp4',
            //         'original_name' => 'Screen Recording 2025-06-25 185007.mp4',
            //         'file_path' => '/storage/technology-videos/e554dc34-fb83-4597-8505-4b89ac6dab1d.mp4',
            //         'file_type' => 'video',
            //         'mime_type' => 'video/mp4',
            //         'file_size' => 1363679,
            //         'created_at' => '2025-06-26 14:03:14',
            //         'updated_at' => '2025-06-26 14:03:14',
            //     ),
            // 13 =>
            //     array(
            //         'id' => 23,
            //         'attachmentable_type' => 'App\\Models\\Setting',
            //         'attachmentable_id' => 1,
            //         'filename' => 'd711b596-7fef-429f-abd1-4367fd799223.mp4',
            //         'original_name' => 'Screen Recording 2025-06-25 185047.mp4',
            //         'file_path' => '/storage/technology-videos/d711b596-7fef-429f-abd1-4367fd799223.mp4',
            //         'file_type' => 'video',
            //         'mime_type' => 'video/mp4',
            //         'file_size' => 532996,
            //         'created_at' => '2025-06-26 14:03:14',
            //         'updated_at' => '2025-06-26 14:03:14',
            //     ),
            // 14 =>
            //     array(
            //         'id' => 24,
            //         'attachmentable_type' => 'App\\Models\\Setting',
            //         'attachmentable_id' => 1,
            //         'filename' => '29d9bdd7-310a-431a-accb-940cd6bc333d.mp4',
            //         'original_name' => 'Screen Recording 2025-06-25 185110.mp4',
            //         'file_path' => '/storage/technology-videos/29d9bdd7-310a-431a-accb-940cd6bc333d.mp4',
            //         'file_type' => 'video',
            //         'mime_type' => 'video/mp4',
            //         'file_size' => 256120,
            //         'created_at' => '2025-06-26 14:03:14',
            //         'updated_at' => '2025-06-26 14:03:14',
            //     ),
            // 15 =>
            //     array(
            //         'id' => 25,
            //         'attachmentable_type' => 'App\\Models\\Setting',
            //         'attachmentable_id' => 1,
            //         'filename' => '7965e17f-ec06-4221-a02a-c985a4692342.mp4',
            //         'original_name' => 'Screen Recording 2025-06-25 185132.mp4',
            //         'file_path' => '/storage/technology-videos/7965e17f-ec06-4221-a02a-c985a4692342.mp4',
            //         'file_type' => 'video',
            //         'mime_type' => 'video/mp4',
            //         'file_size' => 649362,
            //         'created_at' => '2025-06-26 14:03:14',
            //         'updated_at' => '2025-06-26 14:03:14',
            //     ),
        ));


    }
}

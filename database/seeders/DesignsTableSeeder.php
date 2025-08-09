<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DesignsTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('designs')->delete();
        
        \DB::table('designs')->insert(array (
            0 => 
            array (
                'id' => 1,
                'slug' => 'abstract',
                'name' => 'Abstract',
                'active' => 1,
                'created_at' => '2025-06-17 17:33:24',
                'updated_at' => '2025-06-17 17:33:24',
            ),
            1 => 
            array (
                'id' => 2,
                'slug' => 'minimal',
                'name' => 'Minimal',
                'active' => 1,
                'created_at' => '2025-06-17 17:33:24',
                'updated_at' => '2025-06-17 17:33:24',
            ),
            2 => 
            array (
                'id' => 3,
                'slug' => 'cartoon',
                'name' => 'Cartoon',
                'active' => 1,
                'created_at' => '2025-06-17 17:33:24',
                'updated_at' => '2025-06-17 17:33:24',
            ),
            3 => 
            array (
                'id' => 4,
                'slug' => 'floral',
                'name' => 'Floral',
                'active' => 1,
                'created_at' => '2025-06-17 17:33:24',
                'updated_at' => '2025-06-17 17:33:24',
            ),
            4 => 
            array (
                'id' => 5,
                'slug' => 'marble',
                'name' => 'Marble',
                'active' => 1,
                'created_at' => '2025-06-17 17:33:24',
                'updated_at' => '2025-06-17 17:33:24',
            ),
        ));
        
        
    }
}
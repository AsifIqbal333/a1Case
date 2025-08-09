<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('design_features', function (Blueprint $table) {
            $table->id();
            $table->foreignId('design_id')->constrained()->cascadeOnDelete();
            $table->string('name'); // e.g., 'Innovation', 'Sound Canal'
            $table->string('type'); // type of feature
            $table->string('left_label')->nullable();   // e.g., 'Conventional'
            $table->string('right_label')->nullable();  // e.g., 'Advanced'
            $table->integer('value')->nullable();      // for scale type: 0-10 or 1-7 etc.
            $table->boolean('boolean_value')->nullable(); // for boolean type
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('design_features');
    }
};

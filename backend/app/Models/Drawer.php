<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Drawer extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'cabinet_id',
        'drawer_number',
        'rows_count',
        'cols_count',
    ];

    public function cabinet()
    {
        return $this->belongsTo(Cabinet::class);
    }

    public function cards()
    {
        return $this->hasMany(Card::class);
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cabinet extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'agency_id',
        'code',
        'name',
        'total_drawers',
    ];

    public function agency()
    {
        return $this->belongsTo(Agency::class);
    }

    public function drawers()
    {
        return $this->hasMany(Drawer::class);
    }

    public function cards()
    {
        return $this->hasMany(Card::class);
    }
}

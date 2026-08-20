<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Movement extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'card_id',
        'from_agency_id',
        'to_agency_id',
        'from_cabinet_id',
        'to_cabinet_id',
        'from_drawer_id',
        'to_drawer_id',
        'from_row',
        'to_row',
        'from_col',
        'to_col',
        'moved_by_user_id',
        'reason',
        'moved_at',
    ];

    protected $casts = [
        'moved_at' => 'datetime',
    ];

    public function card()
    {
        return $this->belongsTo(Card::class);
    }

    public function movedBy()
    {
        return $this->belongsTo(User::class, 'moved_by_user_id');
    }
}

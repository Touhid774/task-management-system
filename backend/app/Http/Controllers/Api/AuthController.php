<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
     $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
     ]);
     $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
     ]);

     $token = $user->createToken('auth_token')->plainTextToken;
     return response()->json([
        'success' => true,
        'message' => 'Account Created Successfully',
        'data' => [
            'user' => $user,
            'token' => $token
        ],
     ],201);
    }

    //login
    public function login(Request $request){
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $validated['email'])->first();
        if(!$user || !Hash::check($validated['password'], $user->password)){
            return response()->json([
                'success'=>false,
                'message' => 'Email or password Invalid'
            ],401);
        }
             $token = $user->createToken('auth_token')->plainTextToken;
            return response()->json([
                'success'=> true,
                'message' => 'Login successfully',
                'data' =>[
                    'user'=> $user,
                    'token' =>$token
                ],
            ], 200);
    }

    //logout
    public function logout( Request $request){
        $request->user()->currentAccessToken()->delete();
        return response()->json([
            'success' =>true,
            'message' => 'Logout successful',
        ],200);
    }
}

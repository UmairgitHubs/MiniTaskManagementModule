<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    public function login(LoginRequest $request): JsonResponse
    {
        $credentials = $request->only('email', 'password');

        // Find user
        $user = User::where('email', $credentials['email'])->first();

        if (!$user || !Hash::check($credentials['password'], $user->password)) {
            return response()->json(['error' => 'Invalid credentials'], 401);
        }

        // Generate token using the JWT manager's fromSubject method
        // This bypasses the type checking issue by using reflection if needed
        try {
            // Ensure the interface is loaded
            if (!interface_exists('Tymon\JWTAuth\Contracts\JWTSubject')) {
                throw new \Exception('JWTSubject interface not found');
            }
            
            // Use reflection to call fromSubject to bypass strict type checking
            $jwt = JWTAuth::getFacadeRoot();
            $reflection = new \ReflectionClass($jwt);
            $method = $reflection->getMethod('fromSubject');
            $token = $method->invoke($jwt, $user);
        } catch (\Exception $e) {
            \Log::error('JWT Token generation failed', [
                'error' => $e->getMessage(),
                'user_id' => $user->id,
                'trace' => $e->getTraceAsString()
            ]);
            
            return response()->json([
                'error' => 'Could not create token',
                'message' => $e->getMessage()
            ], 500);
        }

        return response()->json([
            'token' => $token,
        ]);
    }
}

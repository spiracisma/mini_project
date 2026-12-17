import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'login.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: WelcomeScreen(),
    );
  }
}

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final screenHeight = MediaQuery.of(context).size.height;
    return Scaffold(
      body: Stack(

        children: [
           Positioned(
            top: screenHeight * 0.22,
            left: 0,
            right: 0,
            bottom: 0,
            child:Image.asset(
              'assets/athleteImage.jpg',
              fit: BoxFit.cover,
              alignment: Alignment.topCenter,
            ),
           ),
          Container(color: Colors.black.withValues(alpha: 0.35)),
          Positioned(
            top: 0,
           left: 0,
           right: 0,
           height: screenHeight * 0.40,
           child: Container(
            decoration: const BoxDecoration(
              color: Color(0xFF0F5E83),
              borderRadius : BorderRadius.only(
                bottomLeft: Radius.circular(50),
                bottomRight: Radius.circular(50),
              )
            )
           ),
         ),
         
          Positioned(
            top: -26,
            right: -115,
            child: Container(
              width: 311,
              height: 276,
              decoration:  BoxDecoration(
                color: const Color(0xFF4FB3DA),
                borderRadius : BorderRadius.all(
                  Radius.elliptical(311,276),
                )
              ),
            ),
          ),
           Positioned(
            top: 24,
            left: 17,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'PULSE',
                  style: GoogleFonts.bebasNeue(
                    color:  const Color(0xFFFFFFFF),
                    fontSize: 96,
                    fontWeight: FontWeight.w400,
                    height: 1.0,
                    letterSpacing: 0,
                  ),
                ),
                SizedBox(height: 30),
                
                SizedBox(
                  width: 162,
                  child: Text(
                    'show up even on slow days',
                    style: GoogleFonts.inter(
                      color: const Color(0xFFFFFFFF),
                      fontSize: 32,
                      fontWeight: FontWeight.w400,
                      height: 1.0,
                      letterSpacing: 0,
                    )
                  )
                )
              ],
            ),
          ),
          Positioned(
            bottom: 114,
            left: 0,
            right: 0,
            child: Center(
              child: SizedBox(
                width: 281,
                height: 50,
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(builder: (context) => const SignUp()),
                    );
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF0F5E83),
                    foregroundColor: Colors.white,
                    elevation: 0,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(20),
                    ),
                  ),
                  child:  Text(
                    'START THE TRIP',
                    style: GoogleFonts.inter(
                      color: const Color(0xFFFFFFFF),
                      fontSize: 20,
                      fontWeight: FontWeight.w400,
                      height: 1.0,
                      letterSpacing: 0,
                    ),
                  )
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
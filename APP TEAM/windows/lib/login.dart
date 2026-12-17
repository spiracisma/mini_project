import 'package:flutter/material.dart';

//not needed. just so the app could run.
void main() {
  runApp(const MaterialApp(debugShowCheckedModeBanner: false, home: SignUp()));
}

class SignUp extends StatefulWidget {
  const SignUp({super.key});

  @override
  State<SignUp> createState() => _SignUpState();
}

class _SignUpState extends State<SignUp> {
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  List<Map<String, dynamic>> users = [];

  void handler() {
    setState(() {
      users.add({
        "email": _emailController.text,
        "password": _passwordController.text,
      });
      _emailController.clear();
      _passwordController.clear();
    });
  }

  static const _lightBlue = Color(0xFF4FB3DB);
  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  InputDecoration _fieldDecoration(String hint, IconData icon) {
    return InputDecoration(
      filled: true,
      fillColor: _lightBlue,
      hintText: hint,
      hintStyle: const TextStyle(color: Colors.black87, fontSize: 14),
      prefixIcon: Icon(icon, color: Colors.black87),
      contentPadding: const EdgeInsets.symmetric(vertical: 10),
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(20),
        borderSide: BorderSide.none,
      ),
    );
  }
    Widget _socialButton(Widget icon) {
      return Container(
        width: 100,
        height: 92,
        decoration: BoxDecoration(
          color: Color(0xff0F5E83),
          borderRadius: BorderRadius.circular(20),
        ),
        child: Center(child: icon),
      );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xff000F22),
      body: SingleChildScrollView(
        child: Column(
          children: [
            Container(
              width: double.infinity,
              height: 487,
              decoration: const BoxDecoration(
                color: Color(0xff0F5E83),
                borderRadius: BorderRadius.only(
                  bottomLeft: Radius.circular(40),
                  bottomRight: Radius.circular(40),
                ),
              ),
              child: SafeArea(
                child: Column(
                  children: [
                    // Top bar
                    Padding(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 20,
                        vertical: 12,
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.end,
                        children: [
                          const Text(
                            'Already have an account?',
                            style: TextStyle(color: Colors.white, fontSize: 13),
                          ),
                          const SizedBox(width: 10),
                          SizedBox(
                            height: 32,
                            child: TextButton(
                              onPressed: () {},
                              style: TextButton.styleFrom(
                                backgroundColor: _lightBlue,
                                foregroundColor: const Color(0xff000F22),
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 14,
                                ),
                                shape: RoundedRectangleBorder(
                                  borderRadius: BorderRadius.circular(20),
                                ),
                              ),
                              child: const Text(
                                'Log In',
                                style: TextStyle(
                                  fontSize: 13,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),

                    const Divider(color: Colors.white54, height: 1),
                    const SizedBox(height: 16),

                    const Text(
                      'Welcome Back',
                      style: TextStyle(
                        color: Colors.white,
                        fontSize: 40,
                        fontWeight: FontWeight.w300,
                      ),
                    ),
                    const SizedBox(height: 6),
                    const Text(
                      'Sign in to continue your gym journey',
                      style: TextStyle(color: Colors.white, fontSize: 12),
                    ),
                    const SizedBox(height: 36),

                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 40),
                      child: TextField(
                        controller: _emailController,
                        keyboardType: TextInputType.emailAddress,
                        decoration: _fieldDecoration(
                          'enter address',
                          Icons.email,
                        ),
                      ),
                    ),
                    const SizedBox(height: 10),
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 40),
                      child: TextField(
                        controller: _passwordController,
                        obscureText: true,
                        decoration: _fieldDecoration(
                          'enter password',
                          Icons.lock,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 30),
            Padding(
  padding: const EdgeInsets.symmetric(horizontal: 40),
  child: SizedBox(
    width: double.infinity,
    height: 44,
    child:
            ElevatedButton(onPressed: handler,
             style: ElevatedButton.styleFrom(
                backgroundColor: _lightBlue,
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(
               borderRadius: BorderRadius.circular(22),
          ),
         ),
       
  
            child: Text("Sign Up →",
            style: TextStyle(fontSize: 22, fontWeight: FontWeight.w300))),
  ),
            ),
            const SizedBox(height: 26),
            const Text(
              "or continue with",
              style: TextStyle(color: Colors.white, fontSize: 12),
            ),
            const SizedBox(height: 20),
            const Divider(
              color: Colors.white54,
              height: 1,
              indent: 40,
              endIndent: 40,
            ),
            const SizedBox(height: 60),
            Row(mainAxisAlignment: MainAxisAlignment.spaceEvenly,
             children:[
                _socialButton( ClipRRect(
    borderRadius: BorderRadius.circular(14),
    child:
                  Image.asset('assets/FaceBook.jpg', width: 55)),),
                _socialButton( ClipRRect(
    borderRadius: BorderRadius.circular(14),
    child:
                  Image.asset('assets/google.jpg', width: 55)),),
                _socialButton( ClipRRect(
    borderRadius: BorderRadius.circular(14),
    child:
                  Image.asset('assets/apple.jpg', width: 55)),),
              ],
            ),
            const SizedBox(height:30),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children:[
                const Text('fit mind', style: TextStyle(color: Colors.white, fontSize: 12),),
                 const Padding(
      padding: EdgeInsets.symmetric(horizontal: 12),
      child: Text('|', style: TextStyle(color: Colors.white54)),),
                const Text('fit body', style: TextStyle(color: Colors.white, fontSize: 12),),
                const Padding(
      padding: EdgeInsets.symmetric(horizontal: 12),
      child: Text('|', style: TextStyle(color: Colors.white54)),),
                const Text('fit life', style: TextStyle(color: Colors.white, fontSize: 12),),
              ]
            )
          ],
        ),
      ),
    );
  }
}

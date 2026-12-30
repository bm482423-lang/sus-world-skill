clang++ -std=c++20 -O3 -march=native -fno-math-errno -ffp-contract=fast main.cpp -o r 2>&1 | grep -E "error" | head

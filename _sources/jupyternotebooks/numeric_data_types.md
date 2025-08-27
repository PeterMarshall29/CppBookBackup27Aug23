---
jupytext:
  formats: md:myst
  text_representation:
    extension: .md
    format_name: myst
kernelspec:
  display_name: C++ 20
  language: c++
  name: cpp20
---

# Numeric Data Types


Now try: 
```{code-cell} c++
:tags: [remove-output, skip-execution]
#include <iostream>
int main(){
int age = 58;
std::string firstName = "Peter";
float shoeSize = 10.5;
double c = 3.0e-8;
char example = 'p';
std::cout <<c;
return 0;
}
```
```{admonition} Code Explanation
:class: note dropdown

Single quotes denote a {term}`char type`. 

`Float` and `double` are both used for {term}`floating point numbers` - "double" denoting double precision (twice as many bits equired for their reprentation in binary).

Scientific notation is formated using a lower or upper case `e` between the significant and the index WITHOUT ANY SPACES!!   

`int` is the keyword for the {term}`integer type`. 

`int` may be preceded by one or two modifiers - `signed`, `unsigned`, `short`, `long, `long long`. The modifiers may be used on their own, and `int` is implied; but `signed` and `unsigned` may also precede `char, and `long` may precede `double`.

````{admonition} Max Size of Numeric Values
:class: note dropdown
The maximum value that can be storde by each {term}`numeric data type` depends on number of bits used by the computer architecture. 

Most computers use 64 bits, meaning that 64 bits are used to represent addresses in memory, allowing larger numbers to be stored.

A 64 bit architecture means that processors are able to load and store 64 bit floating point numbers.

Integer values do not follow a 
On a 64 bits system: `int` uses 32 bits: `short` uses 16 bits, and `long` uses 64 bits.

```{list-table}
:header-rows: 1
:name: Maximum size of Numeric Types on a 64 bit architecture
* - short
  - 32767
* - Int
  - 2147483647
* - long
   - 9,223,372,036,854,775,807
* - Float
  - 3.40282e+38
* - Double  
  - 1.797e308
* - long Double  
  - 1.18973e+4932 
```
````


## Floating Point Literals

By default, a floating-point literal is of type double. Again, a compiler ought to warn about floating-
point literals that are too large to be represented. Here are some floating-point literals:
1.23 .23 0.23 1. 1.0 1.2e10 1.23e−15
Note that a space cannot occur in the middle of a floating-point literal. For example, 65.43 e−21 is not a floating-point literal but rather four separate lexical tokens (causing a syntax error):
65.43 e − 21
If you want a floating-point literal of type float, you can define one using the suffix f or F:
3.14159265f 2.0f 2.997925F 2.9e−3f
If you want a floating-point literal of type long double, you can define one using the suffix l or L:
3.14159265L 2.0L 2.997925L 2.9e−3L

## `Sizeof()`

Some implementation-defined aspects of fundamental types can be found by a simple use of sizeof, and more can be found in <limits>. For example:
//#include <limits>
int main()
{
	std::cout << "size of long " << sizeof(1L) << '\n';
	std::cout << "size of long long " << sizeof(1LL) << '\n';
	std::cout << "largest float == " << std::numeric_limits<float>::max() << '\n';
	std::cout << "char is signed == " << std::numeric_limits<char>::is_signed << '\n';
}
The functions in <limits> (§40.2) are constexpr (§10.4) so that they can be used without run-time overhead and in contexts that require a constant expression.


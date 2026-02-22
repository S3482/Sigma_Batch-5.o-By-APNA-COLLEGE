import java.util.Scanner;

public class SumOfTwoNumber {

  public static int simpleInterest(int p, int r, int t){
    int si = ((p*r*t)/100);
    return si;
  }
  public static void main(String[] args) {
      Scanner sc =new Scanner(System.in);
      int p =sc.nextInt();
      int r =sc.nextInt();
      int t =sc.nextInt();
      System.out.println(simpleInterest(p,r,t));
      

    //  Scanner sc = new Scanner(System.in);
    //  System.out.print("Enter 1st Number :: ");
    //  int num1 = sc.nextInt();
    //  System.out.print("Enter 2st Number :: ");
    //  int num2 = sc.nextInt();
    //  System.out.println("Sum of two number ::: "+(num1+num2));
  }
}

class Patterns
{
	public static void main(String[] args) 
	{
		 for(int i=0;i<4;i++)
        {
            for(int j=0;j<4;j++)
            {
            System.out.print("* ");
            }
			System.out.println();
        }
		for (int i = 0; i<7; i++) {
            for(int j=0; j<i; j++){
                System.out.print("* ");
            }
            System.out.println();
            
        }
        for(int i=0; i<6; i++)
        {
            for(int j=1; j<=i; j++)
            {
                System.out.print("* ");
            }
            System.out.println();
        }
        for(int i=1; i<6; i++)
        {
            for(int j=1; j<=i; j++)
            {
                System.out.print(j);
            }
            System.out.println();
        }
        for(int i=1; i<6; i++)
        {
            for(int j=1; j<=i; j++)
            {
                System.out.print(i);
            }
            System.out.println();
        }
        int n=6;
        for(int i=0; i<n; i++)
        {
            for(int j=0; j<n-i-1; j++)
            {
                System.out.print("* ");
            }
            System.out.println("");
        }
        int m=6;
        for(int i=1; i<m; i++)
        {
            for(int j=1; j<m-i+1; j++)
            {
                System.out.print(j);
            }
            System.out.println("");
        } 
        int k=5;
        for(int i=0; i<n; i++)
        {
            for(int j=0; j<k-i-1; j++)
            {
                System.out.print("  ");
            }
            for(int j=0; j<2*i+1; j++)
            {
                System.out.print(" * ");
            }
            for(int j=0; j<k-i-1; j++)
            {
                System.out.print("  ");
            }
            System.out.println();
        }
    
	}
}


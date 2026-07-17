#include <iostream>
#include <list>
#include <vector>
#include <algorithm>
#include <cmath>
using namespace std;
int main()
{
    int n;
    cin >> n;
    vector<int> old_arr(n * 2);
    for (int i = 0; i < n; i++)
    {
        for (int k = 0; k < n - i; k++)
        {
            cout << " ";
        }
        if (i == 0)
        {
            cout << "1 " << endl;
        }
        else
        {
            vector<int> new_arr(n * 2);
            for (int j = 0; j <= i; j++)
            {
                if (j == 0)
                {
                    cout << "1 ";
                    new_arr[j] = 1;
                    continue;
                }
                if (j == i)
                {
                    cout << "1 ";
                    new_arr[j] = 1;

                    break;
                }
                int new_insert = old_arr[j - 1] + old_arr[j];
                cout << new_insert << " ";
                new_arr[j] = new_insert;
            }
            old_arr = new_arr;
            cout << endl;
        }
    }
}
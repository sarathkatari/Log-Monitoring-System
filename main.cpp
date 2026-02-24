#include <iostream>
#include <fstream>
#include <string>

using namespace std;

int main() {

    ifstream file("logs.txt");

    if (!file) {
        cout << "File not found!" << endl;
        return 1;
    }

    string line;
    int errorCount = 0;
    int warningCount = 0;
    int infoCount = 0;

    while (getline(file, line)) {

        if (line.find("ERROR") != string::npos) {
            errorCount++;
        }
        else if (line.find("WARNING") != string::npos) {
            warningCount++;
        }
        else if (line.find("INFO") != string::npos) {
            infoCount++;
        }
    }

    file.close();

    cout << "----- Log Summary -----" << endl;
    cout << "Errors: " << errorCount << endl;
    cout << "Warnings: " << warningCount << endl;
    cout << "Info: " << infoCount << endl;

    return 0;
}
# Accounting Automation Toolkit

A small offline tool for checking that trial balance debits and credits agree. This first version is a standalone prototype for a future accounting platform. It contains fictional data only.

## Try it

1. Download the repository using **Code → Download ZIP** and extract the folder.
2. Keep the files together and open **index.html** in a modern browser.
3. Select **Check balance**. The example totals 1500.00 on each side.
4. Change 1500.00 to 1490.00 and check again. Debits should exceed credits by 10.00.

## Use spreadsheet data

Copy three adjacent columns from Excel in the order below. Omit headings and totals. Select all text inside the input box and paste.

| Account | Debit | Credit |
| --- | ---: | ---: |
| 1000 Cash | 1200.00 | 0 |
| 5000 Rent | 300.00 | 0 |
| 3000 Capital | 0 | 1500.00 |

Use a single currency and period. Enter one net balance per row, with no negative numbers, currency symbols or thousands separators. Use a decimal point and at most two decimal places. A blank amount counts as zero if the other side has a value. The tool reports the first invalid row.

## Scope and privacy

The code processes pasted values locally using integer hundredths. It makes no network calls and has no save function. Balanced totals alone do not establish completeness or accuracy. This prototype does not calculate tax or verify compliance in Ireland or Georgia.

## Contributing

Run the optional automated checks with Node.js using `node test.js`. No dependencies are required. For bug reports, include a fictional example and the expected result. Never submit client records or confidential information.

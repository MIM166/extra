/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 81.33333333333333, "KoPercent": 18.666666666666668};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8133333333333334, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.78, 500, 1500, "Notice"], "isController": false}, {"data": [0.74, 500, 1500, "Moodle"], "isController": false}, {"data": [0.92, 500, 1500, "Home"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 150, 28, 18.666666666666668, 205.33333333333334, 43, 4324, 77.5, 240.90000000000018, 996.149999999999, 3304.5100000000184, 0.33870366816072617, 2.553578686507175, 0.16141346685784608], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Notice", 50, 11, 22.0, 131.43999999999997, 44, 1284, 62.0, 162.89999999999992, 1026.6499999999985, 1284.0, 0.5098139179199592, 1.7843487127198572, 0.23797954371654345], "isController": false}, {"data": ["Moodle", 50, 13, 26.0, 381.4600000000001, 155, 4324, 184.0, 594.6999999999999, 2027.4499999999978, 4324.0, 0.5092531293604798, 6.00741647612112, 0.23572849933287837], "isController": false}, {"data": ["Home", 50, 4, 8.0, 103.1, 43, 1044, 60.5, 108.59999999999998, 507.6499999999965, 1044.0, 0.5099179032175819, 3.7332563675998163, 0.25495895160879095], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["The operation lasted too long: It took 204 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 261 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 574 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 875 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 82 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 957 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 4,324 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,200 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,044 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 2,325 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 140 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 81 milliseconds, but should not have lasted longer than 80 milliseconds.", 2, 7.142857142857143, 1.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 169 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 213 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 269 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 179 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 113 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 87 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 244 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 89 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,212 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 205 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,284 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,784 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 108 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 311 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 597 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 3.5714285714285716, 0.6666666666666666], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 150, 28, "The operation lasted too long: It took 81 milliseconds, but should not have lasted longer than 80 milliseconds.", 2, "The operation lasted too long: It took 204 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 261 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 574 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 875 milliseconds, but should not have lasted longer than 80 milliseconds.", 1], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Notice", 50, 11, "The operation lasted too long: It took 81 milliseconds, but should not have lasted longer than 80 milliseconds.", 2, "The operation lasted too long: It took 89 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, "The operation lasted too long: It took 1,212 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, "The operation lasted too long: It took 1,284 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, "The operation lasted too long: It took 179 milliseconds, but should not have lasted longer than 80 milliseconds.", 1], "isController": false}, {"data": ["Moodle", 50, 13, "The operation lasted too long: It took 204 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 213 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 261 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 269 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 574 milliseconds, but should not have lasted longer than 200 milliseconds.", 1], "isController": false}, {"data": ["Home", 50, 4, "The operation lasted too long: It took 1,044 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, "The operation lasted too long: It took 113 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, "The operation lasted too long: It took 140 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, "The operation lasted too long: It took 957 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});

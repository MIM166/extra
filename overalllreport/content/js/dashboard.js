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

    var data = {"OkPercent": 72.66811279826464, "KoPercent": 27.33188720173536};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7266811279826464, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.78, 500, 1500, "Notice"], "isController": false}, {"data": [0.896774193548387, 500, 1500, "Moodle"], "isController": false}, {"data": [0.92, 500, 1500, "Home"], "isController": false}, {"data": [0.38, 500, 1500, "home"], "isController": false}, {"data": [0.6886792452830188, 500, 1500, "home/notice"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 461, 126, 27.33188720173536, 1097.9219088937095, 40, 11089, 151.0, 6579.800000000003, 8569.099999999997, 10187.139999999998, 0.43569937310326645, 3.2736624380711468, 0.2066393324773715], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Notice", 50, 11, 22.0, 131.43999999999997, 44, 1284, 62.0, 162.89999999999992, 1026.6499999999985, 1284.0, 0.5098139179199592, 1.7843487127198572, 0.23797954371654345], "isController": false}, {"data": ["Moodle", 155, 16, 10.32258064516129, 245.92903225806458, 146, 4324, 172.0, 244.4, 389.1999999999974, 3204.5599999999954, 0.23206337276414424, 2.724769342575694, 0.10672692766060655], "isController": false}, {"data": ["Home", 50, 4, 8.0, 103.1, 43, 1044, 60.5, 108.59999999999998, 507.6499999999965, 1044.0, 0.5099179032175819, 3.7332563675998163, 0.25495895160879095], "isController": false}, {"data": ["home", 100, 62, 62.0, 4378.88, 40, 11089, 5964.0, 9204.900000000001, 10031.55, 11083.709999999997, 0.9170862336185471, 6.714253411560789, 0.45854311680927357], "isController": false}, {"data": ["home/notice", 106, 33, 31.132075471698112, 173.6603773584905, 44, 1496, 62.5, 584.9999999999998, 916.0, 1496.0, 0.7500707613925842, 2.6226770361590717, 0.3468275677540334], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["The operation lasted too long: It took 204 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 261 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,937 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,302 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 60 milliseconds, but should not have lasted longer than 55 milliseconds.", 2, 1.5873015873015872, 0.43383947939262474], "isController": false}, {"data": ["The operation lasted too long: It took 203 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 57 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 1,105 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 875 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,603 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,048 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,471 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 168 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 4,324 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 10,560 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 1,044 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 2,325 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,836 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 58 milliseconds, but should not have lasted longer than 55 milliseconds.", 3, 2.380952380952381, 0.6507592190889371], "isController": false}, {"data": ["The operation lasted too long: It took 8,449 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,387 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 75 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 169 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,250 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 736 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,973 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 1,496 milliseconds, but should not have lasted longer than 55 milliseconds.", 2, 1.5873015873015872, 0.43383947939262474], "isController": false}, {"data": ["The operation lasted too long: It took 244 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 343 milliseconds, but should not have lasted longer than 330 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 100 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 9,565 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 9,985 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 311 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 77 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,666 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 10,034 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 6,333 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 574 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 78 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 87 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 88 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 151 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 451 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 670 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 123 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 1,200 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 9,078 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 6,157 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 140 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 81 milliseconds, but should not have lasted longer than 80 milliseconds.", 2, 1.5873015873015872, 0.43383947939262474], "isController": false}, {"data": ["The operation lasted too long: It took 7,653 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 213 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 137 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 307 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 916 milliseconds, but should not have lasted longer than 55 milliseconds.", 2, 1.5873015873015872, 0.43383947939262474], "isController": false}, {"data": ["The operation lasted too long: It took 7,458 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 666 milliseconds, but should not have lasted longer than 330 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 5,634 milliseconds, but should not have lasted longer than 80 milliseconds.", 2, 1.5873015873015872, 0.43383947939262474], "isController": false}, {"data": ["The operation lasted too long: It took 7,339 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 1,212 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,402 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 1,284 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 1,784 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 56 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 108 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 9,792 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 101 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 68 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 9,711 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,580 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 130 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,727 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 564 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 67 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,951 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,159 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,827 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,144 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 110 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 269 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 2, 1.5873015873015872, 0.43383947939262474], "isController": false}, {"data": ["The operation lasted too long: It took 6,246 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 113 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 6,395 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 87 milliseconds, but should not have lasted longer than 80 milliseconds.", 2, 1.5873015873015872, 0.43383947939262474], "isController": false}, {"data": ["The operation lasted too long: It took 10,470 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 64 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 205 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 6,626 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,825 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 597 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 634 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 81 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 661 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 552 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 82 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,493 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,794 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 9,007 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 957 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,131 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 10,437 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 982 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 11,089 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,789 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 179 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,171 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 6,724 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 9,219 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 89 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,599 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 5,771 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 537 milliseconds, but should not have lasted longer than 55 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,995 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 7,971 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,989 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}, {"data": ["The operation lasted too long: It took 8,095 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, 0.7936507936507936, 0.21691973969631237], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 461, 126, "The operation lasted too long: It took 58 milliseconds, but should not have lasted longer than 55 milliseconds.", 3, "The operation lasted too long: It took 60 milliseconds, but should not have lasted longer than 55 milliseconds.", 2, "The operation lasted too long: It took 1,496 milliseconds, but should not have lasted longer than 55 milliseconds.", 2, "The operation lasted too long: It took 81 milliseconds, but should not have lasted longer than 80 milliseconds.", 2, "The operation lasted too long: It took 916 milliseconds, but should not have lasted longer than 55 milliseconds.", 2], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Notice", 50, 11, "The operation lasted too long: It took 81 milliseconds, but should not have lasted longer than 80 milliseconds.", 2, "The operation lasted too long: It took 89 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, "The operation lasted too long: It took 1,212 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, "The operation lasted too long: It took 1,284 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, "The operation lasted too long: It took 179 milliseconds, but should not have lasted longer than 80 milliseconds.", 1], "isController": false}, {"data": ["Moodle", 155, 16, "The operation lasted too long: It took 204 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 213 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 261 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 269 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 574 milliseconds, but should not have lasted longer than 200 milliseconds.", 1], "isController": false}, {"data": ["Home", 50, 4, "The operation lasted too long: It took 1,044 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, "The operation lasted too long: It took 113 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, "The operation lasted too long: It took 140 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, "The operation lasted too long: It took 957 milliseconds, but should not have lasted longer than 110 milliseconds.", 1, "", ""], "isController": false}, {"data": ["home", 100, 62, "The operation lasted too long: It took 5,634 milliseconds, but should not have lasted longer than 80 milliseconds.", 2, "The operation lasted too long: It took 8,937 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, "The operation lasted too long: It took 7,302 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, "The operation lasted too long: It took 9,711 milliseconds, but should not have lasted longer than 80 milliseconds.", 1, "The operation lasted too long: It took 203 milliseconds, but should not have lasted longer than 80 milliseconds.", 1], "isController": false}, {"data": ["home/notice", 106, 33, "The operation lasted too long: It took 58 milliseconds, but should not have lasted longer than 55 milliseconds.", 3, "The operation lasted too long: It took 60 milliseconds, but should not have lasted longer than 55 milliseconds.", 2, "The operation lasted too long: It took 916 milliseconds, but should not have lasted longer than 55 milliseconds.", 2, "The operation lasted too long: It took 1,496 milliseconds, but should not have lasted longer than 55 milliseconds.", 2, "The operation lasted too long: It took 81 milliseconds, but should not have lasted longer than 55 milliseconds.", 1], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});

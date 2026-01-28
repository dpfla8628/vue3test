<template>
    <div style="width:1000px; height:700px;">

    </div>
    <div id="container" style="width: 1000px; height: 9000px;"></div>
</template>

<script>
import { ref, onMounted } from 'vue';

import Highcharts from 'highcharts';
import HighchartsMore from 'highcharts/highcharts-more'; // 추가 모듈 필요한 경우
import HighchartsTreeMap from 'highcharts/modules/treemap';
import HighchartsTreeGraph from 'highcharts/modules/treegraph';
import HighchartsExporting from 'highcharts/modules/exporting';
import HighchartsAccessibility from 'highcharts/modules/accessibility';

if (typeof Highcharts === 'object') {
// Highcharts 모듈 초기화
// 필요한 모듈 등록
    HighchartsMore(Highcharts);
    HighchartsTreeMap(Highcharts);
    HighchartsTreeGraph(Highcharts);
    HighchartsExporting(Highcharts);
    HighchartsAccessibility(Highcharts);
}


export default {
    setup() {
        const container = ref(null);



        onMounted(() => {

            container.value = document.getElementById('container');
            console.log(container.value)
            if (container.value) {
                const myData = [
                    {
                        id: '0.0',
                        parent: '',
                        name: 'The World'
                    },
                    {
                        id: '1.4',
                        parent: '0.0',
                        name: 'Europe'
                    },
                    {
                        id: '1.5',
                        parent: '0.0',
                        name: 'Oceanic'
                    },
                    /* Europe */
                    {
                        id: '2.15',
                        parent: '1.4',
                        name: 'Eastern Europe'
                    },

                    {
                        id: '2.16',
                        parent: '1.4',
                        name: 'Northern Europe'
                    },
                    /* Oceania */
                    {
                        id: '2.19',
                        parent: '1.5',
                        name: 'Australia and New Zealand'
                    },

                    {
                        id: '2.20',
                        parent: '1.5',
                        name: 'Melanesia'
                    }
                ];

                for( let i=0; i< 500; i++) {
                    myData.push({id:'2.20' + i, parent: '2.20', name:'name-' + i})
                }

                const chartOptions = {
                    title: {
                        text: 'Treegraph with box layout'
                    },
                    series: [
                        {
                            type: 'treegraph',
                            data:myData,
                            tooltip: {
                                pointFormat: '{point.name}'
                            },
                            marker: {
                                symbol: 'rect',
                                width: '25%'
                            },
                            borderRadius: 10,
                            dataLabels: {
                                pointFormat: '{point.name}',
                                style: {
                                    whiteSpace: 'nowrap'
                                }
                            },
                            levels: [
                                {
                                    level: 1,
                                    levelIsConstant: false
                                },
                                {
                                    level: 2,
                                    colorByPoint: true
                                },
                                {
                                    level: 3,
                                    colorVariation: {
                                        key: 'brightness',
                                        to: -0.5
                                    }
                                },
                                {
                                    level: 4,
                                    colorVariation: {
                                        key: 'brightness',
                                        to: 0.5
                                    }
                                }
                            ]
                        }
                    ]
                }

                Highcharts.chart(container.value, chartOptions);
            }
        });

        return {
            container
        };
    }
};
</script>
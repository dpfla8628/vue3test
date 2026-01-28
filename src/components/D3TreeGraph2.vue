<script>
import treeData from '../assets/treedata.json'
import * as d3 from 'd3'; // Make sure you've installed d3 library
export default {
    // 반응형 상태
    data() {
        return {
            treeData: treeData,
            count:0
        }
    },

    // methods는 속성 값을 변경하고 업데이트 할 수 있는 함수
    methods: {
        arrayToTreeStruct(data) {
            let treeMap = {}
            const sortedArray = data.sort((a, b) => a.ord - b.ord);
            for (let key in sortedArray ){

                console.log(sortedArray[key])

            }
        }
    },

    // 수명 주기 훅
    mounted() {
        var svg = d3.select("svg"),
            width = +svg.attr("width"),
            height = +svg.attr("height"),
            g = svg.append("g").attr("transform", "translate(40,0)");
        const treeMap = this.arrayToTreeStruct(this.treeData)
        var tree = d3.tree()
            .size([height - 400, width - 160]);

        var cluster = d3.cluster()
            .size([height, width - 160]);

        var stratify = d3.stratify()
            .parentId(function(d) { return d.id.substring(0, d.id.lastIndexOf(".")); });




            var root = this.treeData
                .sort(function(a, b) { return (a.height - b.height) || a.id.localeCompare(b.id); });

            cluster(root);

            var link = g.selectAll(".link")
                .data(root.descendants().slice(1))
                .enter().append("path")
                .attr("class", "link")
                .attr("d", diagonal);

            var node = g.selectAll(".node")
                .data(root.descendants())
                .enter().append("g")
                .attr("class", function(d) { return "node" + (d.children ? " node--internal" : " node--leaf"); })
                .attr("transform", function(d) { return "translate(" + d.y + "," + d.x + ")"; });

            node.append("circle")
                .attr("r", 2.5);

            node.append("text")
                .attr("dy", 3)
                .attr("x", function(d) { return d.children ? -8 : 8; })
                .style("text-anchor", function(d) { return d.children ? "end" : "start"; })
                .text(function(d) { return d.id.substring(d.id.lastIndexOf(".") + 1); });

            d3.selectAll("input")
                .on("change", changed);

            var timeout = setTimeout(function() {
                d3.select("input[value=\"tree\"]")
                    .property("checked", true)
                    .dispatch("change");
            }, 1000);

            function changed() {
                timeout = clearTimeout(timeout);
                (this.value === "tree" ? tree : cluster)(root);
                var t = d3.transition().duration(750);
                node.transition(t).attr("transform", function(d) { return "translate(" + d.y + "," + d.x + ")"; });
                link.transition(t).attr("d", diagonal);
            }

        function diagonal(d) {
            return "M" + d.y + "," + d.x
                + "C" + (d.parent.y + 100) + "," + d.x
                + " " + (d.parent.y + 100) + "," + d.parent.x
                + " " + d.parent.y + "," + d.parent.x;
        }

    }
}
</script>

<template>
    <svg width="600" height="400"></svg>
</template>
<style>
.node circle {
    fill: #fff;
    stroke: steelblue;
    stroke-width: 3px;
}

.node text {
    font: 12px sans-serif;
}

.link {
    fill: none;
    stroke: #ccc;
    stroke-width: 2px;
}
</style>
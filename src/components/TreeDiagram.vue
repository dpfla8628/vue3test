<template>
    <div id="body" style="height: 800px;"></div>
</template>
    
<script setup>
    import { onMounted } from 'vue';
    import * as d3 from 'd3';
    import data from '../assets/data.json';
    
    onMounted(() => {
        var margin = { top: 20, right: 120, bottom: 20, left: 120 },
            width = 960 - margin.right - margin.left,
            height = 800 - margin.top - margin.bottom;
            
        var i = 0,
        duration = 750,
        rectW = 100,
        rectH = 30;
        
        var tree = d3.tree().size([1070, 1040]);
        var root = d3.hierarchy(data, function(d) { return d.children; })
        tree(root);
        
        var diagonal = d3.linkVertical()
        .x(function(d) { return d.x + rectW / 2; })
        .y(function(d) { return d.y + rectH / 2; });

        var svg = d3.select("#body").append("svg")
            .attr("width", 1000)
            .attr("height", 1000);

        var g = svg.append("g")
            .attr("transform", "translate(350,20)");

        var zoom = d3.zoom()
            .scaleExtent([1, 3])
            .on("zoom", function (event) {
                g.attr("transform", event.transform);
            });

        svg.call(zoom);

        // 초기 위치로 이동
        svg.call(zoom.transform, d3.zoomIdentity.translate(350, 20));
    
        console.log('root', root)

        root.x0 = 0;
        root.y0 = height / 2;
    
        function collapse(d) {
            if (d.data && d.data.children) {
                d._children = d.data.children;
                d._children.forEach(collapse);
                d.children = null;
            } else if (d.children) {
                d._children = d.children;
                d._children.forEach(collapse);
                d.children = null;
            } else if (d._children) {
                d._children = d._children;
                d._children.forEach(collapse);
                d.children = null;
            }
        }
    
        root.data.children.forEach(collapse);
        update(root);
    
        function update(source) {

            // Compute the new tree layout.
            // 노드와 링크의 배열을 얻습니다. d3.tree()는 노드에 x, y 위치를 직접 할당합니다.
            var nodes = root.descendants();
            var links = root.links();

            // Normalize for fixed-depth.
            nodes.forEach(function (d) {
                d.y = d.depth * 180;
            });

            // 노드 업데이트
            var node = svg.selectAll("g.node")
                .data(nodes, function(d) { return d.id || (d.id = ++i); });


            // Enter any new nodes at the parent's previous position.
            var nodeEnter = node.enter().append("g")
                .attr("class", "node")
                .attr("transform", function (d) {
                return "translate(" + source.x0 + "," + source.y0 + ")";
            }).on("click", click);

            nodeEnter.append("rect")
                .attr("width", rectW)
                .attr("height", rectH)
                .attr("stroke", "black")
                .attr("stroke-width", 1)
                .style("fill", function (d) {
                return d.data.children ? "lightsteelblue" : "#fff";
            });

            nodeEnter.append("text")
                .attr("x", rectW / 2)
                .attr("y", rectH / 2)
                .attr("dy", ".35em")
                .attr("text-anchor", "middle")
                .text(function (d) {
                return d.data.name;
            });

            // Transition nodes to their new position.
            var nodeUpdate = node.transition()
                .duration(duration)
                .attr("transform", function (d) {
                return "translate(" + d.x + "," + d.y + ")";
            });

            nodeUpdate.select("rect")
                .attr("width", rectW)
                .attr("height", rectH)
                .attr("stroke", "black")
                .attr("stroke-width", 1)
                .style("fill", function (d) {
                return d.data.children ? "lightsteelblue" : "#fff";
            });

            nodeUpdate.select("text")
                .style("fill-opacity", 1);

            // Transition exiting nodes to the parent's new position.
            var nodeExit = node.exit().transition()
                .duration(duration)
                .attr("transform", function (d) {
                return "translate(" + source.x + "," + source.y + ")";
            }).remove();

            nodeExit.select("rect")
                .attr("width", rectW)
                .attr("height", rectH)
                //.attr("width", bbox.getBBox().width)""
                //.attr("height", bbox.getBBox().height)
                .attr("stroke", "black")
                .attr("stroke-width", 1);

            nodeExit.select("text");

            // Update the links…
            var link = svg.selectAll("path.link")
                .data(links, function(d) { return d.target.id; });

            // Enter any new links at the parent's previous position.
            link.enter().insert("path", "g")
                .attr("class", "link")
                .attr("x", rectW / 2)
                .attr("y", rectH / 2)
                .attr("d", function (d) {
                var o = {
                    x: source.x0,
                    y: source.y0
                };
                return diagonal({
                    source: o,
                    target: o
                });
            });

            // Transition links to their new position.
            link.transition()
                .duration(duration)
                .attr("d", diagonal);

            // Transition exiting nodes to the parent's new position.
            link.exit().transition()
                .duration(duration)
                .attr("d", function (d) {
                var o = {
                    x: source.x,
                    y: source.y
                };
                return diagonal({
                    source: o,
                    target: o
                });
            }).remove();

            // Stash the old positions for transition.
            nodes.forEach(function (d) {
                d.x0 = d.x;
                d.y0 = d.y;
            });
        }
    
        // Toggle children on click.
        function click(d) {
            if (d.data && d.data.children) {
                d._children = d.data.children;
                d.children = null;
            } else if (d._children){
                d.children = d._children;
                d._children = null;
            } else {
                d.children = d.children;
                d._children = null;
            }
            update(d);
        }
    });
    </script>
    
    <style scoped>
    .node {
        cursor: pointer;
    }
    .node rect {
        fill: #fff;
        stroke: steelblue;
        stroke-width: 1.5px;
    }
    .node text {
        font: 10px sans-serif;
    }
    .link {
        fill: none;
        stroke: #ccc;
        stroke-width: 1.5px;
    }
</style>
    
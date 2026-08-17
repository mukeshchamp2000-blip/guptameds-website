import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { PriceHistory } from '../types';

export function PriceTrendChart({ data }: { data: PriceHistory[] }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !data || data.length === 0) return;

    const margin = { top: 20, right: 20, bottom: 30, left: 40 };
    const width = 450 - margin.left - margin.right;
    const height = 200 - margin.top - margin.bottom;

    // Clear previous
    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3.scalePoint()
      .domain(data.map(d => d.month))
      .range([0, width])
      .padding(0.5);

    const y = d3.scaleLinear()
      .domain([
        d3.min(data, d => d.price)! * 0.9, 
        d3.max(data, d => d.price)! * 1.1
      ])
      .range([height, 0]);

    // Add X axis
    svg.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .attr('color', '#94a3b8')
      .selectAll('text')
      .attr('font-size', '10px');

    // Add Y axis
    svg.append('g')
      .call(d3.axisLeft(y).ticks(5).tickFormat(d => `₹${d}`))
      .attr('color', '#94a3b8')
      .selectAll('text')
      .attr('font-size', '10px');

    // Grid lines
    svg.append('g')
      .attr('class', 'grid')
      .call(d3.axisLeft(y).ticks(5).tickSize(-width).tickFormat(() => ''))
      .attr('color', '#f1f5f9')
      .style('stroke-dasharray', '3,3');

    // Define line generator
    const line = d3.line<PriceHistory>()
      .x(d => x(d.month)!)
      .y(d => y(d.price))
      .curve(d3.curveMonotoneX);

    // Add path
    svg.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#10b981') // emerald-500
      .attr('stroke-width', 2.5)
      .attr('d', line);

    // Add dots
    svg.selectAll('.dot')
      .data(data)
      .enter().append('circle')
      .attr('class', 'dot')
      .attr('cx', d => x(d.month)!)
      .attr('cy', d => y(d.price))
      .attr('r', 4)
      .attr('fill', '#10b981')
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 1.5)
      .on('mouseover', function(event, d) {
        d3.select(this).attr('r', 6);
      })
      .on('mouseout', function(event, d) {
        d3.select(this).attr('r', 4);
      });

  }, [data]);

  return (
    <div className="w-full overflow-x-auto hide-scrollbar flex justify-center bg-slate-50 rounded-xl border border-slate-100 p-2">
      <svg ref={svgRef}></svg>
    </div>
  );
}

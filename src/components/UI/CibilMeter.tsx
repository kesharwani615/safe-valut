import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

interface Iprops {
    score: number
}

const CibilMeter:React.FC<Iprops> = ({ score }) => {
    const getColor = (score:number) => {
        if (score < 300) return '#D32F2F'; // Poor
        if (score < 650) return '#FF9800'; // Average
        if (score < 750) return '#8BC34A'; // Good
        return '#388E3C'; // Excellent
    };

    const options: ApexOptions = {
        chart: {
            type: 'radialBar',
            offsetY: -20,
        },
        plotOptions: {
            radialBar: {
                startAngle: -135,
                endAngle: 135,
                track: {
                    background: '#e0e0e0',
                    strokeWidth: '97%',
                },
                dataLabels: {
                    name: {
                        show: true,
                        fontSize: '16px',
                        color: '#666',
                    },
                    value: {
                        show: true,
                        fontSize: '30px',
                        color: getColor(score),
                        formatter: () => `${score}`,
                    },
                },
            },
        },
        fill: {
            colors: [getColor(score)],
        },
        labels: ['CIBIL Score'],
    };

    const series = [((score - 300) / 600) * 100];

    return (
        <div className="p-4">
            <Chart options={options} series={series} type="radialBar" height={250} />
        </div>
    );
};

export default CibilMeter;

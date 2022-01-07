
import { Chart } from 'primereact/chart';

const RadarChart = ({ title, labels, data }: any) => {

  const initialchartData = {
    labels: labels,
    datasets: [
      {
        label: title,
        backgroundColor: 'rgba(59,130,246,0.2)',
        borderColor: 'rgba(59,130,246,1)',
        pointBackgroundColor: 'rgba(59,130,246,1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(59,130,246,1)',
        data: data
      },

    ]
  };
  const lightOptions = {
    plugins: {
      legend: {
        labels: {
          color: '#495057'
        }
      }
    },

    scales: {
      r: {
        pointLabels: {
          color: '#495057',
        },
        grid: {
          color: '#ebedef',
        },
        angleLines: {
          color: '#ebedef'
        },
        suggestedMin: 0,
        suggestedMax: 100
      }
    }
  };


  return(<Chart type="radar" data={initialchartData} options={lightOptions} />)


}

export default RadarChart;

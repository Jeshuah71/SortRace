// define the information our component receives
interface ArrayVisualizerProps {
  array: number[]
  title: string
}

// Create our reusable component
export function ArrayVisualizer({
  array,
  title
}: ArrayVisualizerProps) {

  return (
    <div className="visualizer">

      <h2>{title}</h2>

      <div className="bars">

        {array.map((value, index) => (
          <div
            key={index}
            className="bar"
            style={{ height: `${value}%` }}
          />
        ))}
      </div>
    </div>
  )
}

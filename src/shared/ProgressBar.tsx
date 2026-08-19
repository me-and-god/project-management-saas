import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

type Props = {
    value:number | null
}

const ProgressBar = ({ value }: Props) => {
 return (
    <Progress value={value} className="w-40  mt-5">
    </Progress>
  )
}

export default ProgressBar
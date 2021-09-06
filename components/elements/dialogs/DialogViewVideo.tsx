import Dialog from './Dialog';
import VideoPlay from './../videos/VideoPlay';

interface PropsDialogViewVideo{
  src: string;
  open: boolean;
  onClose: Function;
}

export default function DialogViewVideo(props: PropsDialogViewVideo){
  const {src, open, onClose} = props;
  return (
    <Dialog open={open} onClose={()=>onClose()}>
      <VideoPlay src={src}/>
    </Dialog>
  );
}

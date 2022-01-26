import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';

const TestInteractivo: React.FunctionComponent = () => {

  return (
    <div>
    </div>
  )
}

(TestInteractivo as PageWithLayoutType).layout = MainLayout;
export default TestInteractivo

import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import AdminTopBanner from 'components/AdminTopBanner';
import { Disclosure, Menu, Transition } from '@headlessui/react'
import { ChevronRightIcon } from '@heroicons/react/outline';

const Evaluacion: React.FunctionComponent = () => {

    return (
        <div>
            <AdminTopBanner />
            <Disclosure>
                <Disclosure.Button>Terms1</Disclosure.Button>
                <Disclosure.Panel>

                    Read and accept1
                </Disclosure.Panel>
            </Disclosure>
        </div>
    );
}


(Evaluacion as PageWithLayoutType).layout = MainLayout;

export default Evaluacion;

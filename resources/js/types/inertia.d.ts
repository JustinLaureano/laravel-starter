import { SharedProps } from './index';

declare module '@inertiajs/react' {
    interface PageProps extends SharedProps {}
}

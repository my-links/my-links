import '@minimalstuff/ui/style.css';
import 'virtual:uno.css';

import App from '@/entrypoints/newtab/App.tsx';
import { mountCollectionsApp } from '@/lib/mount_app';

void mountCollectionsApp(App);

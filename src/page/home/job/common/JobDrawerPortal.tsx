import {Box, Portal} from '@mui/material';
import type {ReactNode, RefObject} from 'react';
import {useCallback, useEffect, useRef, useState} from 'react';

interface JobDrawerPortalProps {
    active: boolean;
    children: ReactNode;
    container: Element | null;
}

interface JobDrawerLayout {
    container: Element | null;
    drawerRef: RefObject<HTMLDivElement | null>;
    handleDrawerRef: (node: HTMLDivElement | null) => void;
}

export function useJobDrawerContainer(rootRef: RefObject<HTMLDivElement | null>): Element | null {
    const [container, setContainer] = useState<Element | null>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) {
            return;
        }
        setContainer(root.closest('.tm-job-shell-main'));
    }, [rootRef]);

    return container;
}

export function useJobDrawerLayout(rootRef: RefObject<HTMLDivElement | null>, drawerWidth: number, mobileViewport: boolean): JobDrawerLayout {
    const drawerRef = useRef<HTMLDivElement | null>(null);
    const container = useJobDrawerContainer(rootRef);
    const handleDrawerRef = useCallback((node: HTMLDivElement | null): void => {
        drawerRef.current = node;
        if (!node) {
            return;
        }
        node.style.width = mobileViewport ? '100%' : `${drawerWidth}px`;
    }, [drawerWidth, mobileViewport]);

    return {container, drawerRef, handleDrawerRef};
}

export function JobDrawerPortal(props: JobDrawerPortalProps) {
    const {active, children, container} = props;

    if (!container) {
        return null;
    }

    return (
        <Portal container={container}>
            <Box style={{display: active ? 'contents' : 'none'}}>
                {children}
            </Box>
        </Portal>
    );
}

import { Button, Dialog, IconButton, Portal } from "@chakra-ui/react";
import Image from "next/image";
import { useRef } from "react";
import { FaTimes } from "react-icons/fa";

export function ProjectDialog({ title, label, icon, children }) {
  const trigger = useRef(null);
  const close = useRef(null);

  return (
    <Dialog.Root
      size="xl"
      scrollBehavior="inside"
      lazyMount
      unmountOnExit
      initialFocusEl={() => close.current}
      finalFocusEl={() => trigger.current}
    >
      <Dialog.Trigger asChild>
        <Button ref={trigger} type="button" className="project-button">
          {icon}
          {label}
        </Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content className="project-dialog">
            <Dialog.Header>
              <Dialog.Title>{title}</Dialog.Title>
            </Dialog.Header>
            <Dialog.CloseTrigger asChild>
              <IconButton ref={close} aria-label="Close dialog" variant="ghost">
                <FaTimes aria-hidden="true" />
              </IconButton>
            </Dialog.CloseTrigger>
            <Dialog.Body tabIndex={0}>{children}</Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}

export function ScreenshotGallery({ screenshots }) {
  return (
    <ul className="screenshot-gallery">
      {screenshots.map(([name, src, width, height]) => (
        <li key={src}>
          <Image
            src={src}
            alt={name}
            width={width}
            height={height}
            sizes="(max-width: 31rem) 42vw, 225px"
          />
        </li>
      ))}
    </ul>
  );
}

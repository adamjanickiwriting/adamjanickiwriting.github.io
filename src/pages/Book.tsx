import {
  Accordion,
  Alert,
  Badge,
  Box,
  Button,
  ButtonLink,
  Icon,
  ui,
} from "@adamjanicki/ui";
import { external } from "@adamjanicki/ui/icons";
import { useState } from "react";
import Markdown from "src/components/Markdown";
import Page from "src/components/Page";
import type { Book as BookConfig } from "src/types";

type Props = {
  book: BookConfig;
};

const deepdiveWarning = `In this section, I’m working under the assumption that you’ve either read the book and are curious to learn more, *or* you’ve accepted the fact that you’re willing to have the book spoiled. Either way, you’ve been warned, so let’s proceed\!`;

export default function Book({ book }: Props) {
  const [statsOpen, setStatsOpen] = useState(false);
  const [showDeepdive, setShowDeepdive] = useState(false);

  let markdown = `# Summary\n\n` + book.summary;

  if (showDeepdive) {
    markdown += `\n\n# Deep Dive\n\n${deepdiveWarning}\n\n${book.deepdive}`;
  }

  return (
    <Page
      title={book.title.toUpperCase()}
      documentTitle={`${book.title} | Adam Janicki Writing`}
      vfx={{ paddingTop: "xxl", gap: "l" }}
      headerProps={{
        vfx: {
          fontWeight: 9,
          marginTop: "l",
          marginBottom: "none",
          paddingX: "l",
        },
        style: {
          fontSize: "clamp(2.5rem, 4vw, 3.25rem)",
          letterSpacing: "0.05em",
          lineHeight: 1,
        },
      }}
    >
      <Box
        vfx={{
          axis: "x",
          align: "center",
          justify: "center",
          wrap: true,
          gap: "xxl",
          width: "full",
          paddingX: "l",
          marginX: "auto",
        }}
        style={{ maxWidth: 1100 }}
      >
        <Box style={{ flex: "1 1 240px", maxWidth: 360 }}>
          <ui.img
            src={book.coverImage}
            alt=""
            vfx={{ width: "full", radius: "rounded", shadow: "floating" }}
          />
        </Box>
        <Box
          vfx={{ axis: "y", gap: "s", stretch: "grow" }}
          style={{ flex: "1 1 300px", maxWidth: 560 }}
        >
          <Badge type="static" vfx={{ fontWeight: 8 }}>
            {book.genre.toUpperCase()}
          </Badge>
          <ui.h2
            vfx={{ fontSize: "xl", fontWeight: 7, margin: "none" }}
            style={{ lineHeight: 1.2 }}
          >
            {book.tagline}
          </ui.h2>
          <ui.p vfx={{ fontSize: "m", color: "muted" }}>
            {book.description}
          </ui.p>
          <Alert
            type="info"
            vfx={{
              axis: "x",
              align: "center",
              justify: "between",
              gap: "m",
              wrap: true,
              width: "full",
              padding: "m",
              radius: "rounded",
              border: true,
              shadow: "subtle",
            }}
          >
            <Box vfx={{ axis: "x", gap: "l", wrap: true }}>
              <BookPrice label="Paperback" price={book.paperbackPrice} />
              <BookPrice label="eBook" price={book.ebookPrice} />
            </Box>
            <ButtonLink
              to={book.amazonUrl}
              newTab
              vfx={{ axis: "x", align: "center", gap: "xs" }}
            >
              View on Amazon
              <Icon icon={external} size="xs" aria-hidden />
            </ButtonLink>
          </Alert>
          <Box
            vfx={{ axis: "x", gap: "s", width: "full", wrap: true }}
            aria-label="Book details"
          >
            <BookStat
              label="Pages"
              value={book.paperbackPageCount.toLocaleString()}
            />
            <BookStat label="Chapters" value={book.chapters.toLocaleString()} />
            <BookStat
              label="Published"
              value={formatPublicationDate(book.published, "short")}
              wide
            />
          </Box>
          <Accordion
            vfx={{ width: "full", shadow: "subtle" }}
            drawers={[
              {
                label: "Fun stats",
                open: statsOpen,
                onOpenChange: setStatsOpen,
                content: (
                  <Box
                    vfx={{
                      axis: "x",
                      gap: "m",
                      wrap: true,
                      width: "full",
                      padding: "m",
                      paddingTop: "none",
                    }}
                    aria-label="Detailed book statistics"
                  >
                    <DetailedStat label="Point of view" value={book.pov} />
                    <DetailedStat label="Typeface" value={book.typeface} />
                    <DetailedStat
                      label="Paragraphs"
                      value={book.paragraphs.toLocaleString()}
                    />
                    <DetailedStat
                      label="Sentences"
                      value={book.sentences.toLocaleString()}
                    />
                    <DetailedStat
                      label="Words"
                      value={book.wordCount.toLocaleString()}
                    />
                    <DetailedStat
                      label="Characters"
                      value={book.characters.toLocaleString()}
                    />
                  </Box>
                ),
              },
            ]}
          />
        </Box>
      </Box>
      <Box
        vfx={{ width: "full", paddingX: "l", marginX: "auto" }}
        style={{ maxWidth: 820 }}
      >
        <Markdown>{markdown}</Markdown>
        {!showDeepdive && (
          <Alert
            type="warning"
            vfx={{ axis: "x", align: "center", justify: "between" }}
          >
            <ui.span>Warning, spoilers ahead!</ui.span>
            <Button onClick={() => setShowDeepdive(!showDeepdive)}>
              Read more
            </Button>
          </Alert>
        )}
      </Box>
    </Page>
  );
}

type BookPriceProps = {
  label: string;
  price: number;
};

function BookPrice({ label, price }: BookPriceProps) {
  return (
    <Box vfx={{ axis: "y", gap: "xxs" }}>
      <ui.span vfx={{ fontSize: "xs", color: "muted", fontWeight: 6 }}>
        {label}
      </ui.span>
      <ui.span vfx={{ fontSize: "l", color: "default", fontWeight: 8 }}>
        {formatPrice(price)}
      </ui.span>
    </Box>
  );
}

type DetailedStatProps = {
  label: string;
  value: string;
};

function DetailedStat({ label, value }: DetailedStatProps) {
  return (
    <Box vfx={{ axis: "y", gap: "xxs" }} style={{ flex: "1 1 120px" }}>
      <ui.span vfx={{ fontSize: "m", fontWeight: 8 }}>{value}</ui.span>
      <ui.span vfx={{ fontSize: "xs", color: "muted", fontWeight: 6 }}>
        {label}
      </ui.span>
    </Box>
  );
}

type BookStatProps = {
  label: string;
  value: string;
  wide?: boolean;
};

function BookStat({ label, value, wide = false }: BookStatProps) {
  return (
    <Box
      vfx={{
        axis: "y",
        gap: "xxs",
        padding: "s",
        radius: "subtle",
        border: true,
        shadow: "subtle",
      }}
      style={{
        flex: wide ? "1.4 1 156px" : "1 1 112px",
        minWidth: wide ? 156 : 112,
      }}
    >
      <ui.span
        vfx={{ fontSize: "l", color: "default", fontWeight: 8 }}
        style={{ whiteSpace: "nowrap" }}
      >
        {value}
      </ui.span>
      <ui.span vfx={{ fontSize: "xs", color: "muted", fontWeight: 6 }}>
        {label}
      </ui.span>
    </Box>
  );
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

function formatPublicationDate(date: string, month: "long" | "short" = "long") {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month,
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

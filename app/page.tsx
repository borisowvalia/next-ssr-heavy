import * as React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import { format } from 'date-fns';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarIcon from '@mui/icons-material/Star';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

export const dynamic = 'force-dynamic';

const PRODUCTS = Array.from({ length: 300 }, (_, i) => ({
  id: i,
  title: `Product ${i + 1}`,
  price: (Math.random() * 1000).toFixed(2),
  rating: 3 + Math.random() * 2,
  category: ['Electronics', 'Clothing', 'Home', 'Books', 'Sports'][i % 5],
  description: `High-quality item with feature set ${i}. Suitable for many use cases. Bestseller in its category.`,
  discount: i % 4 === 0 ? Math.floor(10 + Math.random() * 40) : 0,
}));

async function fakeFetch() {
  await new Promise((r) => setTimeout(r, 100));
  return { fetched_at: Date.now(), region: 'ru-central1' };
}

export default async function Home() {
  const meta = await fakeFetch();
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box mb={4}>
        <Typography variant="h3" gutterBottom fontWeight="bold">
          Marketplace
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Rendered server-side at {format(new Date(meta.fetched_at), 'yyyy-MM-dd HH:mm:ss.SSS')} in {meta.region}.
          Displaying {PRODUCTS.length} products.
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {PRODUCTS.map((p) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardHeader
                title={p.title}
                subheader={p.category}
                titleTypographyProps={{ variant: 'h6' }}
                action={
                  <IconButton aria-label="favorite">
                    <FavoriteIcon />
                  </IconButton>
                }
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Stack direction="row" spacing={1} mb={1}>
                  <Chip
                    icon={<StarIcon />}
                    label={p.rating.toFixed(1)}
                    size="small"
                    color="primary"
                  />
                  {p.discount > 0 && (
                    <Chip
                      icon={<LocalOfferIcon />}
                      label={`-${p.discount}%`}
                      size="small"
                      color="error"
                    />
                  )}
                  <Chip
                    icon={<TrendingUpIcon />}
                    label="hot"
                    size="small"
                    variant="outlined"
                  />
                </Stack>
                <Divider sx={{ my: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  {p.description}
                </Typography>
                <Typography variant="h6" sx={{ mt: 2 }}>
                  ${p.price}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" startIcon={<ShoppingCartIcon />}>
                  Add to cart
                </Button>
                <Button size="small">Details</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

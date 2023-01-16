import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import productImage from "./product.jpg";
import { Link } from "react-router-dom";

export default function DashboardCard(props) {
    return (
        <Link to={`/${props.url}`}>
          <Card sx={{ maxWidth: 345 }}>
            <CardActionArea>
              <CardMedia
                component="img"
                width ="50%"
                height="auto"
                image={props.image}
                alt="green iguana"
              />
              <CardContent>
                <Typography gutterBottom variant="h6" component="div">
                  {props.title}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Link>
    );
}

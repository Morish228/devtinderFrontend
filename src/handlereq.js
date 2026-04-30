// utils/handleReq.js
import axios from "axios";
import { baseurl } from "./utils/constants";
import { useDispatch } from "react-redux";
import { removeConnection } from "./features/counter/Connectionslice";
const dispatch = useDispatch();


export 
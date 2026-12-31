import networkx as nx

# Create a simulated road network
road_network = nx.Graph()

# Add demo locations
locations = [
    "Bhubaneswar",
    "Cuttack",
    "Jajpur",
    "Puri",
    "Khurda",
    "Paradip"
]

road_network.add_nodes_from(locations)

# Add simulated connections and distances (in km)
roads = [
    ("Bhubaneswar", "Cuttack", 27),
    ("Bhubaneswar", "Puri", 60),
    ("Bhubaneswar", "Khurda", 25),
    ("Cuttack", "Jajpur", 45),
    ("Cuttack", "Paradip", 85),
    ("Jajpur", "Paradip", 70),
    ("Khurda", "Puri", 40),
]

for start, end, distance in roads:
    road_network.add_edge(
        start,
        end,
        distance=distance
    )


def optimize_route(start_location, destination):

    if start_location not in road_network:
        return {
            "error": "Starting location is not supported"
        }

    if destination not in road_network:
        return {
            "error": "Destination is not supported"
        }

    try:
        route = nx.shortest_path(
            road_network,
            source=start_location,
            target=destination,
            weight="distance"
        )

        total_distance = nx.shortest_path_length(
            road_network,
            source=start_location,
            target=destination,
            weight="distance"
        )

        return {
            "route": route,
            "total_distance_km": total_distance,
            "status": "success",
            "mode": "simulated"
        }

    except nx.NetworkXNoPath:
        return {
            "error": "No connected route found"
        }
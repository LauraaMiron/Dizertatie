class Node:
    def __init__(self, feature=None, threshold=None, left=None, right=None, value=None):
        self.feature = feature #col
        self.threshold = threshold #x[feat]<=thres go left/right
        self.left = left
        self.right = right
        self.value = value

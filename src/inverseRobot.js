'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const res = {};

  for (const value in robot) {
    const key = robot[value];

    if (res.hasOwnProperty(key)) {
      return null;
    }
    res[key] = value;
  };

  return res;
}

module.exports = inverseRobot;

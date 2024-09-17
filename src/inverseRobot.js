'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const values = Object.values(robot);

  if (values.length !== new Set(values).size) {
    return null;
  }

  const newObj = {};

  for (const key in robot) {
    newObj[robot[key]] = key;
  }

  return newObj;
}

module.exports = inverseRobot;
